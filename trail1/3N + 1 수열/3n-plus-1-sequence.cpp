#include <bits/stdc++.h>
using namespace std;

int main() {
    int N;
    cin >> N;
    int cnt = 0;
    while(N != 1){
        cnt++;
        if(N % 2 == 0) N /= 2;
        else{
            N *= 3;
            N++;
        }
    }
    cout << cnt;
    return 0;
}