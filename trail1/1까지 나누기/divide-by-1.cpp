#include <bits/stdc++.h>
using namespace std;

int main() {
    // Please write your code here.
    int N;
    cin >> N;
    int i = 0;
    while(true){
        i++;
        N /= i;
        if(N <= 1){
            cout << i;
            break;
        }
    }
    return 0;
}