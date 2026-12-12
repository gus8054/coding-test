#include <bits/stdc++.h>
using namespace std;

int main() {
    // Please write your code here.
    int a, b;
    cin >> a >> b;
    long long result = 1;
    for(int i = 1; i <= b; i++){
        if(i % a == 0) result *= i;
    }
    cout << result;
    return 0;
}